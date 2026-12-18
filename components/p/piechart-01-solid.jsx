import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zro_j6boq.css';
import '../../css/z/zjkk-dbnw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zro_j6boq"/><path class="zjkk-dbnw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:piechart-01-solid"} {...others} />);
}

export default Component;
