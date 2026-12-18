import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z-a86b9uj.css';
import '../../css/e/eqbic1b4z.css';
import '../../css/i/i1sp_9bbu.css';
import '../../css/s/s3m8o9y2t.css';
import '../../css/q/qexsi6bzg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="z-a86b9uj"><path class="eqbic1b4z"/><path class="i1sp_9bbu"/></g><path class="s3m8o9y2t"/><path class="qexsi6bzg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:grid-dashboard-circle-duo-stroke"} {...others} />);
}

export default Component;
