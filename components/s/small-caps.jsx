import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fqh981f4q.css';
import '../../css/w/wvcrffbdo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fqh981f4q"/><line x1="4.5" x2="10.5" y1="15" y2="15"/><path class="wvcrffbdo"/><line x1="16" x2="20" y1="17" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:small-caps"} {...others} />);
}

export default Component;
