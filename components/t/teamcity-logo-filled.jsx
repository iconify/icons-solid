import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x9q5x5rnr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="x9q5x5rnr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:teamcity-logo-filled"} {...others} />);
}

export default Component;
