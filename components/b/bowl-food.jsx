import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sg-s4ecau.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sg-s4ecau"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:bowl-food"} {...others} />);
}

export default Component;
