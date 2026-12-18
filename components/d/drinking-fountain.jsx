import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vy88ysbfb.css';
import '../../css/b/bqi0rhk_u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vy88ysbfb"/><path class="bqi0rhk_u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:drinking-fountain"} {...others} />);
}

export default Component;
