import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrfkiabvu.css';
import '../../css/q/qlkv_acjo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wrfkiabvu"/><line x1="12" x2="12" y1="7" y2="12.5"/><line x1="10.5" x2="12" y1="8.75" y2="8.75"/><line x1="12" x2="13.5" y1="11" y2="11"/><rect class="qlkv_acjo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:folder-archive"} {...others} />);
}

export default Component;
