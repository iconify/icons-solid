import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/al8mucqsy.css';
import '../../css/s/sva8q7-hk.css';
import '../../css/y/yhudh1mhj.css';
import '../../css/o/os2sj81xa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="al8mucqsy"/><circle class="sva8q7-hk"/><line x1="10" x2="17.25" y1="6.5" y2="6.5"/><rect class="yhudh1mhj"/><circle class="os2sj81xa"/><line x1="10" x2="17.25" y1="17.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:layout-cards"} {...others} />);
}

export default Component;
