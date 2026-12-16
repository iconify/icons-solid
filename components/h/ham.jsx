import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mat10lbur.css';
import '../../css/n/nn1vofnlb.css';
import '../../css/i/i4-okgbuy.css';
import '../../css/j/j14v8mbeb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mat10lbur wm-k"/><path class="nn1vofnlb wm-k"/><path class="i4-okgbuy wm-k"/><path class="j14v8mbeb wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:ham"} {...others} />);
}

export default Component;
