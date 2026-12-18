import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g1e5d2bei.css';
import '../../css/l/l0a27rn6a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g1e5d2bei"/><line x1="6.25" x2="15" y1="8" y2="8"/><line x1="6.25" x2="10.25" y1="11.5" y2="11.5"/><path class="l0a27rn6a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:certificate-check"} {...others} />);
}

export default Component;
