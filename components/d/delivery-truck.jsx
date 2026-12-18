import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fr_kmybpc.css';
import '../../css/b/bcn0mhx1l.css';
import '../../css/s/ssxvwii7s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fr_kmybpc"/><path class="bcn0mhx1l"/><path class="ssxvwii7s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:delivery-truck"} {...others} />);
}

export default Component;
