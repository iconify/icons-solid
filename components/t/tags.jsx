import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/p/p391jcbxy.css';
import '../../css/g/gx0b4bb2m.css';
import '../../css/l/lb62e-80w.css';
import '../../css/e/evd33bcww.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGmknZMZEz" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="p391jcbxy"/></mask></defs><g mask="url(#SVGmknZMZEz)"><path class="gx0b4bb2m"/></g><path class="lb62e-80w"/><path class="evd33bcww"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:tags"} {...others} />);
}

export default Component;
