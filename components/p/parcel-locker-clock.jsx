import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b7n-ycbdc.css';
import '../../css/c/cwezm0nix.css';
import '../../css/d/da9uw3blb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b7n-ycbdc"/><circle class="cwezm0nix"/><path class="da9uw3blb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:parcel-locker-clock"} {...others} />);
}

export default Component;
