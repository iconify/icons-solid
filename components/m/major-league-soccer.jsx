import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wmg5npomu.css';

const viewBox = {"width":206.743,"height":38.483};
const content = `<path class="wmg5npomu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:major-league-soccer"} {...others} />);
}

export default Component;
