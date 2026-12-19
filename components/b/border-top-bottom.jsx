import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ftjx-rf5r.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ftjx-rf5r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:border-top-bottom"} {...others} />);
}

export default Component;
