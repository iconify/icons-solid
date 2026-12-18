import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bjf325b_f.css';
import '../../css/a/asdz-u81i.css';
import '../../css/l/l85p7cc9k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="bjf325b_f"/><rect class="asdz-u81i"/><circle class="l85p7cc9k"/><line x1="6" x2="6" y1="17" y2="19.5"/><line x1="18" x2="18" y1="17" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:set-top-box"} {...others} />);
}

export default Component;
