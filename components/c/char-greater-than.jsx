import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/ktjyw130g.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ktjyw130g"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:char-greater-than"} {...others} />);
}

export default Component;
