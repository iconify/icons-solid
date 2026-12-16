import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/btoxjwtnv.css';
import '../../css/w/wi31a6q4m.css';
import '../../css/j/j166_ubbc.css';
import '../../css/g/ghj72k_qs.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="btoxjwtnv wm-k"/><path class="wi31a6q4m wm-a"/><path class="j166_ubbc wm-a"/><path class="ghj72k_qs wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:hot-dog"} {...others} />);
}

export default Component;
