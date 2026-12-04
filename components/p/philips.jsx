import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wjdxyzboa.css';
import '../../css/j/jd6vx1b_a.css';

const viewBox = {"width":786.276,"height":1001};
const content = `<path class="wjdxyzboa"/><path class="jd6vx1b_a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:philips"} {...others} />);
}

export default Component;
