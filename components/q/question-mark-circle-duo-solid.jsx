import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/ci958qv5r.css';
import '../../css/q/qvonrzbmk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ci958qv5r"/><path class="qvonrzbmk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:question-mark-circle-duo-solid"} {...others} />);
}

export default Component;
