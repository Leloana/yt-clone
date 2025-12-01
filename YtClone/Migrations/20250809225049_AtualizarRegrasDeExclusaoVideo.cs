using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace YtClone.Migrations
{
    /// <inheritdoc />
    public partial class AtualizarRegrasDeExclusaoVideo : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Comentarios_Videos_VideoId",
                table: "Comentarios");

            migrationBuilder.DropForeignKey(
                name: "FK_Curtidas_Videos_VideoId",
                table: "Curtidas");

            migrationBuilder.AddForeignKey(
                name: "FK_Comentarios_Videos_VideoId",
                table: "Comentarios",
                column: "VideoId",
                principalTable: "Videos",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Curtidas_Videos_VideoId",
                table: "Curtidas",
                column: "VideoId",
                principalTable: "Videos",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Comentarios_Videos_VideoId",
                table: "Comentarios");

            migrationBuilder.DropForeignKey(
                name: "FK_Curtidas_Videos_VideoId",
                table: "Curtidas");

            migrationBuilder.AddForeignKey(
                name: "FK_Comentarios_Videos_VideoId",
                table: "Comentarios",
                column: "VideoId",
                principalTable: "Videos",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_Curtidas_Videos_VideoId",
                table: "Curtidas",
                column: "VideoId",
                principalTable: "Videos",
                principalColumn: "Id");
        }
    }
}
