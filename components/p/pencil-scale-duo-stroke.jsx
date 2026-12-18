import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/ylli5r-qj.css';
import '../../css/a/akqkebvvw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ylli5r-qj"/><path class="akqkebvvw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:pencil-scale-duo-stroke"} {...others} />);
}

export default Component;
