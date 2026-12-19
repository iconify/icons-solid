import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/b/ba7n792xp.css';
import '../../css/k/kaafy9bqv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="ba7n792xp"/><path class="kaafy9bqv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:folder-favorite"} {...others} />);
}

export default Component;
