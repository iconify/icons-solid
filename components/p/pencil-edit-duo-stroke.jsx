import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u6dzn1b0r.css';
import '../../css/r/rqtwa1bzy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="u6dzn1b0r"/><path class="rqtwa1bzy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:pencil-edit-duo-stroke"} {...others} />);
}

export default Component;
