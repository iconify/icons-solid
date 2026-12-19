import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ia_i50bof.css';
import '../../css/c/cwezm0nix.css';
import '../../css/d/da9uw3blb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ia_i50bof"/><circle class="cwezm0nix"/><path class="da9uw3blb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:card-clock"} {...others} />);
}

export default Component;
