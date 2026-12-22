import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/s6h3fhb6g.css';
import '../../css/h/hmatt3xsk.css';
import '../../css/e/e53fu8bym.css';
import '../../css/p/pp5kuo6na.css';
import '../../css/p/pwcniabdc.css';
import '../../css/j/js32nwi5v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="s6h3fhb6g"/><path class="hmatt3xsk"/><path class="e53fu8bym"/><path class="pp5kuo6na"/><path class="pwcniabdc"/><path class="js32nwi5v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:ticket"} {...others} />);
}

export default Component;
