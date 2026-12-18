import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ikirqmbyo.css';
import '../../css/m/m86ozybpf.css';
import '../../css/t/tajymgb1v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ikirqmbyo"/><line x1="12" x2="12" y1="5.75" y2="7.5"/><path class="m86ozybpf"/><line x1="8.88" x2="15.12" y1="11.75" y2="11.75"/><line x1="5.5" x2="18.5" y1="16" y2="16"/><path class="tajymgb1v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:buoy"} {...others} />);
}

export default Component;
