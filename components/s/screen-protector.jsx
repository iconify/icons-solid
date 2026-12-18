import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kk83wvqkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="kk83wvqkz"/><line x1="9" x2="14.5" y1="12" y2="6.5"/><line x1="9.5" x2="15" y1="17" y2="11.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:screen-protector"} {...others} />);
}

export default Component;
