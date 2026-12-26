import { sizeGuides, type ProductId } from '../data/catalog'

export function SizeGuide({ productId }: { productId: ProductId }) {
  const guide = sizeGuides[productId]
  return (
    <div className="size-guide">
      <table>
        <thead>
          <tr>
            {guide.columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {guide.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) => (
                <td key={`${row[0]}-${guide.columns[index]}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p>Measurements are garment inches, laid flat. Size up for a looser drape.</p>
    </div>
  )
}
