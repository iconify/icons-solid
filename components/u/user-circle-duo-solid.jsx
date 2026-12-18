import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/di1qgf_8z.css';
import '../../css/x/xnbaxhbbk.css';
import '../../css/x/xgndcwb3k.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="di1qgf_8z"/><path class="xnbaxhbbk"/><path class="xgndcwb3k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:user-circle-duo-solid"} {...others} />);
}

export default Component;
