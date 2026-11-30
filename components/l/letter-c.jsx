import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gkn0q9-af.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gkn0q9-af"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:letter-c"} {...others} />);
}

export default Component;
