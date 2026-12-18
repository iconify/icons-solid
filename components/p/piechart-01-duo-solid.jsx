import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w7d4nac2h.css';
import '../../css/z/zro_j6boq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w7d4nac2h"/><path class="zro_j6boq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:piechart-01-duo-solid"} {...others} />);
}

export default Component;
