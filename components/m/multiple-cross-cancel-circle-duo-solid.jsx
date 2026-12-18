import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/enwossf3r.css';
import '../../css/y/ymmm4jbqs.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="enwossf3r"/><path class="ymmm4jbqs"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:multiple-cross-cancel-circle-duo-solid"} {...others} />);
}

export default Component;
