import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sox2w3_jb.css';
import '../../css/a/ap4ij9ucy.css';
import '../../css/t/tkli2jbqw.css';
import '../../css/d/d3c-mzbhq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="sox2w3_jb"/><path class="ap4ij9ucy"/><line x1="15" x2="18.5" y1="8.25" y2="8.25"/><circle class="tkli2jbqw"/><circle class="d3c-mzbhq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bowling"} {...others} />);
}

export default Component;
