import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cw36_6mco.css';
import '../../css/q/qv68gwbcu.css';
import '../../css/o/ou9e02tmf.css';
import '../../css/b/b11jnib-r.css';
import '../../css/w/w82owpzgc.css';
import '../../css/z/zcwz-nomc.css';
import '../../css/g/gr0ydpb0u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cw36_6mco"/><circle class="qv68gwbcu"/><circle class="ou9e02tmf"/><circle class="b11jnib-r"/><circle class="w82owpzgc"/><circle class="zcwz-nomc"/><circle class="gr0ydpb0u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-scatter"} {...others} />);
}

export default Component;
