import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i9ypncb9b.css';
import '../../css/c/c9uapbcsj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i9ypncb9b"/><line x1="4" x2="8" y1="7.5" y2="7.5"/><line x1="4" x2="8" y1="12" y2="12"/><line x1="4" x2="8" y1="16.5" y2="16.5"/><path class="c9uapbcsj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:notebook-share"} {...others} />);
}

export default Component;
