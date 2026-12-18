import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/or1arqbzz.css';
import '../../css/v/v6ibq0bfp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="or1arqbzz"/><path class="v6ibq0bfp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-open"} {...others} />);
}

export default Component;
