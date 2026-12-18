import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ikirqmbyo.css';
import '../../css/l/lc44opbco.css';
import '../../css/e/e32n0zb3l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ikirqmbyo"/><line x1="12" x2="12" y1="5.75" y2="7.25"/><line x1="7" x2="17" y1="7.25" y2="7.25"/><path class="lc44opbco"/><line x1="7" x2="17" y1="16.25" y2="16.25"/><line x1="12" x2="12" y1="16.25" y2="18.25"/><circle class="e32n0zb3l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shock-absorber"} {...others} />);
}

export default Component;
