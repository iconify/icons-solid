import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z91knl7um.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="z91knl7um"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:circle-arrow-out-up-left-s"} {...others} />);
}

export default Component;
