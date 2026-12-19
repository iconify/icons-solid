import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zzu5zh6_l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zzu5zh6_l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:rectangle-image-pencil-simple"} {...others} />);
}

export default Component;
