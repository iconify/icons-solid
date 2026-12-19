import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lj8a1sbvs.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lj8a1sbvs"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:shape-triangle-right-flip"} {...others} />);
}

export default Component;
