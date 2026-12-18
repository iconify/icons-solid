import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hf33-dbat.css';
import '../../css/b/b7bvyhbnh.css';
import '../../css/b/bpkqkccnr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hf33-dbat"/><path class="b7bvyhbnh"/><path class="bpkqkccnr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:linkedin-duo-solid"} {...others} />);
}

export default Component;
