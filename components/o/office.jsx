import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a3bjk6b0z.css';
import '../../css/w/wsfmb0byn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a3bjk6b0z"/><line x1="3" x2="21" y1="21" y2="21"/><line x1="7.5" x2="8.5" y1="7" y2="7"/><line x1="11.5" x2="12.5" y1="7" y2="7"/><line x1="7.5" x2="8.5" y1="10.5" y2="10.5"/><line x1="11.5" x2="12.5" y1="10.5" y2="10.5"/><line x1="7.5" x2="8.5" y1="14" y2="14"/><line x1="11.5" x2="12.5" y1="14" y2="14"/><path class="wsfmb0byn"/><line x1="17.25" x2="18.25" y1="13" y2="13"/><line x1="17.25" x2="18.25" y1="16.5" y2="16.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:office"} {...others} />);
}

export default Component;
