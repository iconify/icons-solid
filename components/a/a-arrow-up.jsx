import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b5eollbft.css';
import '../../css/i/ijtu6wmfr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="b5eollbft"/><path class="ijtu6wmfr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:a-arrow-up"} {...others} />);
}

export default Component;
