import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h-ponhqnq.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v3n0ubbdg.css';
import '../../css/g/gz34swbie.css';
import '../../css/b/bz_nocbbb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h-ponhqnq secondary"/><g class="dt0cm9dhy primary"><path class="v3n0ubbdg"/><path class="gz34swbie"/><path class="bz_nocbbb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:print-landscape-short-duo"} {...others} />);
}

export default Component;
