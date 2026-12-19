import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/spml9tbfk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="spml9tbfk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:2-ellipses-7"} {...others} />);
}

export default Component;
