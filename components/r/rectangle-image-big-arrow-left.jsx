import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jrs8i6w-y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jrs8i6w-y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:rectangle-image-big-arrow-left"} {...others} />);
}

export default Component;
