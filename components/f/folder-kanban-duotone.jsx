import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kdhzq9elx.css';
import '../../css/e/emd5ykbgi.css';
import '../../css/c/czbajl16t.css';
import '../../css/m/mz75cjjye.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kdhzq9elx"/><path class="kdhzq9elx"/><path class="emd5ykbgi"/><path class="czbajl16t"/><path class="mz75cjjye"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-kanban-duotone"} {...others} />);
}

export default Component;
