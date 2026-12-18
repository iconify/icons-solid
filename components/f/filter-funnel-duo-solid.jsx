import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o_l9-cbhj.css';
import '../../css/l/ld3ysfwdv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o_l9-cbhj"/><path class="ld3ysfwdv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:filter-funnel-duo-solid"} {...others} />);
}

export default Component;
