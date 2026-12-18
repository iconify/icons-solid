import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jplau3bji.css';
import '../../css/g/gpd69u29d.css';
import '../../css/l/l0_l3zgig.css';
import '../../css/q/qf9gt9bmr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jplau3bji"/><path clip-rule="evenodd" class="gpd69u29d"/><path class="l0_l3zgig"/><path class="qf9gt9bmr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:lock-open-duo-stroke"} {...others} />);
}

export default Component;
