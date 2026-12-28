import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qpf4dy7jy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qpf4dy7jy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:align-start-horizontal"} {...others} />);
}

export default Component;
