import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yyz697bhk.css';
import '../../css/q/q11021bio.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="yyz697bhk"/><path clip-rule="evenodd" class="q11021bio"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:airplane-duo-solid"} {...others} />);
}

export default Component;
