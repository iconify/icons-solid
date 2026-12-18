import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aeagufb4n.css';
import '../../css/h/hqyp8ybjh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="aeagufb4n"/><line x1="2.75" x2="21.25" y1="20.5" y2="20.5"/><line x1="19.25" x2="19.25" y1="20.5" y2="4"/><path class="hqyp8ybjh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:elevation"} {...others} />);
}

export default Component;
