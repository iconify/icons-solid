import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tdj55zs3y.css';
import '../../css/i/ip46zreof.css';
import '../../css/j/jd7u-9bmp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="tdj55zs3y"/><line x1="7" x2="10.5" y1="6.5" y2="6.5"/><circle class="ip46zreof"/><path class="jd7u-9bmp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:audio-guide"} {...others} />);
}

export default Component;
