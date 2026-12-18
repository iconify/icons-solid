import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o-7o13bwx.css';
import '../../css/j/jumc56bvv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o-7o13bwx"/><path class="jumc56bvv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:log-out-right-contrast"} {...others} />);
}

export default Component;
