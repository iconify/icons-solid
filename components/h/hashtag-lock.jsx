import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gzuevkb3r.css';
import '../../css/o/ofe9q2b5d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="10" x2="8" y1="3.5" y2="20.5"/><path class="gzuevkb3r"/><line x1="4.5" x2="20.5" y1="9" y2="9"/><path class="ofe9q2b5d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hashtag-lock"} {...others} />);
}

export default Component;
