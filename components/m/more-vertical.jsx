import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rf2iq2_-s.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/x/x9pg_ycce.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="rf2iq2_-s"/><circle class="k5cuun4bu"/><circle class="x9pg_ycce"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:more-vertical"} {...others} />);
}

export default Component;
