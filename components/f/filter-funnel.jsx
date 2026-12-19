import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jfmv2da6x.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jfmv2da6x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:filter-funnel"} {...others} />);
}

export default Component;
