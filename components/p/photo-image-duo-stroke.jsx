import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f5f-wu56g.css';
import '../../css/n/nhkuhvizk.css';
import '../../css/e/etugpiv_o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="f5f-wu56g"/><path class="nhkuhvizk"/><path class="etugpiv_o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:photo-image-duo-stroke"} {...others} />);
}

export default Component;
