import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.gfjbtov6z {
  fill: var(--svg-color--fff, #fff);
  d: path("M8.571 4H5.428l9.143 16h4V4h-2.857v12.286z");
}

.quc5b3wzk {
  fill: var(--svg-color--ff1e43, #ff1e43);
  d: path("M24 0H0v24h24z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="quc5b3wzk"/><path class="gfjbtov6z"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"token-branded:vib-background"} {...others} />);
}

export default Component;
