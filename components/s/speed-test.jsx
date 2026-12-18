import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x2slb9y3g.css';
import '../../css/n/nxcjk5gco.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x2slb9y3g"/><circle class="nxcjk5gco"/><line x1="13.12" x2="15.86" y1="12.66" y2="9.4"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:speed-test"} {...others} />);
}

export default Component;
